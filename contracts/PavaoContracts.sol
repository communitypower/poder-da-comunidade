// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title PavaoToken (PAV)
 * @dev Token utilitário e de investimento da comunidade Pavão-Pavãozinho.
 * Suprimento máximo: 1.000.000 PAV.
 */
contract PavaoToken is ERC20, ERC20Burnable, Ownable {
    uint256 public constant MAX_SUPPLY = 1000000 * 10 ** 18; // 1 Milhão de PAV

    constructor(address initialOwner) ERC20("Pavao Token", "PAV") Ownable(initialOwner) {
        _mint(initialOwner, MAX_SUPPLY);
    }

    /**
     * @dev Função para distribuir rendimentos da Cooperativa DAO (Mercado Verde).
     */
    function distributeYield(address[] calldata recipients, uint256[] calldata amounts) external onlyOwner {
        require(recipients.length == amounts.length, "Arrays length mismatch");
        for (uint256 i = 0; i < recipients.length; i++) {
            _transfer(owner(), recipients[i], amounts[i]);
        }
    }
}

/**
 * @title VozToken (VOZ)
 * @dev Soulbound Token (SBT) inalienável que representa o poder de voto do morador.
 * Não pode ser transferido, vendido ou roubado.
 */
contract VozToken is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    mapping(address => bool) public hasVoz;

    constructor(address initialOwner) ERC721("Voz Comunitaria", "VOZ") Ownable(initialOwner) {}

    /**
     * @dev Emite um token VOZ para um morador verificado.
     */
    function mintVoz(address to) external onlyOwner {
        require(!hasVoz[to], "Morador ja possui um token VOZ");
        
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();
        
        _safeMint(to, tokenId);
        hasVoz[to] = true;
    }

    /**
     * @dev Sobrescreve as funções de transferência para tornar o token Soulbound (inalienável).
     */
    function _update(address to, uint256 tokenId, address auth) internal virtual override returns (address) {
        address from = _ownerOf(tokenId);
        require(from == address(0) || to == address(0), "VOZ: Token inalienavel (Soulbound)");
        return super._update(to, tokenId, auth);
    }
}

/**
 * @title PavaoGovernance
 * @dev Contrato de governança que utiliza o token VOZ para votação.
 */
contract PavaoGovernance is Ownable {
    VozToken public vozToken;

    struct Proposal {
        uint256 id;
        string description;
        uint256 votesFor;
        uint256 votesAgainst;
        uint256 endTime;
        bool executed;
        mapping(address => bool) hasVoted;
    }

    uint256 public proposalCount;
    mapping(uint256 => Proposal) public proposals;

    event ProposalCreated(uint256 id, string description, uint256 endTime);
    event Voted(uint256 proposalId, address voter, bool support);

    constructor(address _vozTokenAddress, address initialOwner) Ownable(initialOwner) {
        vozToken = VozToken(_vozTokenAddress);
    }

    function createProposal(string memory _description, uint256 _durationInDays) external onlyOwner {
        uint256 proposalId = proposalCount++;
        Proposal storage p = proposals[proposalId];
        p.id = proposalId;
        p.description = _description;
        p.endTime = block.timestamp + (_durationInDays * 1 days);
        
        emit ProposalCreated(proposalId, _description, p.endTime);
    }

    function vote(uint256 _proposalId, bool _support) external {
        require(vozToken.hasVoz(msg.sender), "Apenas detentores do token VOZ podem votar");
        
        Proposal storage p = proposals[_proposalId];
        require(block.timestamp < p.endTime, "Votacao encerrada");
        require(!p.hasVoted[msg.sender], "Voce ja votou nesta proposta");

        p.hasVoted[msg.sender] = true;

        if (_support) {
            p.votesFor++;
        } else {
            p.votesAgainst++;
        }

        emit Voted(_proposalId, msg.sender, _support);
    }
}
